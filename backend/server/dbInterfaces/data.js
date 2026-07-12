const db = require("./db")
const {v7}=require('uuid')
const getMessages = async (userId, chatId, lastId = v7(), limit) => {
  const result = await db.query(`select json_agg(json_build_object('messageId', id, 'text', text, 'authorId', writerId)) as messages, json_agg(id) as ids
from (
  select id, text, writerId from messages
  where chatId=$1 and exists(
    select 1 from accountstochats
    where chatId=$1 and accountId=$2
  ) and id < $3
  order by id desc
  limit $4
);`,[chatId,userId,lastId,limit]
  )
  return result.rows[0]
}

module.exports = getMessages
