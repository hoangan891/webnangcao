import Myorders from './MyordersComponent';
import Mycart from './MycartComponent';
import Myprofile from './MyprofileComponent';
import Login from './LoginComponent';
import Active from './ActiveComponent';
import Signup from './SignupComponent';
import Product from './ProductComponent';
import React, { Component } from 'react';
import Menu from './MenuComponent';
import Inform from './InformComponent';
import Home from './HomeComponent';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProductDetail from './ProductDetailComponent';
class Main extends Component {
  render() {
    return (
      <div className="body-customer">
        <Menu />
        <Inform />
        <Routes>
          <Route path='/myorders' element={<Myorders />} />
          <Route path='/mycart' element={<Mycart />} />
          <Route path='/myprofile' element={<Myprofile />} />
          <Route path='/login' element={<Login />} />
          <Route path='/active' element={<Active />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/' element={<Navigate replace to='/home' />} />
          <Route path='/home' element={<Home />} />
          <Route path='/product/category/:cid' element={<Product />} />
          <Route path='/product/search/:keyword' element={<Product />} />
          <Route path='/product/:id' element={<ProductDetail />} />
        </Routes>
      </div>
    );
  }
}
export default Main;