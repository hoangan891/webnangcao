import React, { Component } from 'react';
import './App.css';
import { BrowserRouter } from 'react-router-dom'; // 1. Import thư viện Router
import MyProvider from './contexts/MyProvider';
import Main from './components/MainComponent';

class App extends Component {
  render() {
    return (
      <MyProvider>
        {/* 2. Bọc Main bằng BrowserRouter */}
        <BrowserRouter>
          <Main />
        </BrowserRouter>
      </MyProvider>
    );
  }
}

export default App;