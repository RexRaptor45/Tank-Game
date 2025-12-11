import React, {useEffect, useState} from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Lobby from './pages/Lobby';
import GamePage from './pages/GamePage';
import Credits from './pages/Credits';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';

export default function App(){
  const nav = useNavigate();
  useEffect(()=>{
    // if user not logged go to login
    const token = localStorage.getItem('token');
    if(!token) nav('/login');
  },[]);
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/" element={<Lobby/>} />
      <Route path="/game" element={<GamePage/>} />
      <Route path="/credits" element={<Credits/>} />
      <Route path="/leaderboard" element={<Leaderboard/>} />
      <Route path="/settings" element={<Settings/>} />
    </Routes>
  );
}
