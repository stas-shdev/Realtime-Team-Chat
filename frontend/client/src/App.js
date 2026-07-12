import AllChats from './components/AllChats';
import Header from './components/Header';
// import image from './ggg.jpg'
import './App.css'
import AllMessages from './components/AllMessages';
import SendMessageBlock from './components/SendMessageBlock';
import InterlocuterInfo from './components/InterlocuterInfo';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ChooseChat from './components/ChooseChat';
import { addSocketHandler, emitSocket } from './api/sockets/sockets';
import getMessages from './api/requests/getMessages';
import getChats from './api/requests/getChats';
import { isTokenValid } from './api/tokenStore';
import { useAuth } from './AuthProvider';
import ChatContextProvider from './ChatContextProvider.js';
import SecondPanel from './components/SecondPanel.jsx';
import FirstPanel from './components/FirstPanel.jsx';

function App() {

  //Todo: check if that chat exist
  //Todo: add optimistic render(or something similar)

  return (
    <ChatContextProvider>
      <div className='App'>
        <FirstPanel></FirstPanel>
        <SecondPanel></SecondPanel>
      </div>
      </ChatContextProvider>
  );
}

export default App;
