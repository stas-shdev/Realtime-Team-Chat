const db = require("./db")

const getChats = async (userId) => {
  const result=await db.query(`select json_object_agg(chats.id, json_build_object('chatId',chats.id,'chatName',chats.chatname)) from chats
    where exists(select 1 from accountstochats where accountid=$1);`,[userId])
  // const result=await db.query(`
  //   select json_build_object('chats', coalesce(chatsObj,'{}'), 'messages', coalesce(messagesObj,'{}'), 'messagesInChats', coalesce(idsArr,'{}')) from (
  //     select 
  //     json_object_agg(chats.id, json_build_object('chatId',chats.id,'chatName',chats.chatname)) as chatsObj,
  //     json_object_agg(m.id, json_build_object('messageId',m.id, 'text', m.text, 'authorId', m.writerId)) filter (where m.id is not null) as messagesObj,
  //     json_object_agg(chats.id, case when m.id is not null then json_array(m.id) else '[]' end) as idsArr from chats
  //     left join lateral (
  //       select * from messages 
  //       where chatId = chats.id
  //       order by created_at desc
  //       limit 1) m on true
  //   where exists(select 1 from accountstochats where accountid = $1 and chatid=chats.id )
  //   );`,[userId])
  // console.log(result.rows)
  return result.rows[0].json_object_agg
}

module.exports=getChats