import { useEffect, useState } from "react";
import { addSocketHandler } from "./api/sockets/sockets";

const useChats = () => {
  return useState({
    chats: {
      // '154644234': { chatId: '154644234', chatName: 'Stas1', chatImage: '', /* isRequested=true/false */ },
      // '8a4fdc80-2270-46c8-905a-14ad59004d3c': { chatId: '8a4fdc80-2270-46c8-905a-14ad59004d3c', chatName: 'Stas1test', chatImage: '' },
      // '444': { chatId: '444', chatName: '444', chatImage: '' },
    },
    messages: {
      // '122334432': { messageId: '122334432', authorId: '1234', authorName: 'Stas', text: 'hello', date: '07.07.2007' },
      // '1223344322': { messageId: '122334432', authorId: '1234', authorName: 'Stas', text: 'hello', date: '07.07.2007' },
      // '1223344324': { messageId: '122334432', authorId: '1234', authorName: 'Stas', text: 'hello', date: '07.07.2007' },
      // '123': { messageId: '122334432', authorId: '1234', authorName: 'Stas', text: ':)', date: '07.07.2007' },
      // '1234': { messageId: '122334432', authorId: '555', authorName: 'Stas', text: 'Hello world', date: '07.07.2007' },
      //ToDo: add status of sending message: error, (was sent), was received, was read
    },
    messagesInChats: {
      // '154644234': ['122334432', '1223344322', '1223344324'],
      // '8a4fdc80-2270-46c8-905a-14ad59004d3c': ['123', '1234'],
      // '444': ['123', '122334432']
    }
  })
}

// addSocketHandler("message",(text)=>{console.log(text)})


export {useChats};