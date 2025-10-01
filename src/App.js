import logo from './logo.svg';
import './App.css';

import React, { Component } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './component/Navbar';
import News from './component/News';
import ScrollToTop from './component/Scrolltop';
import LoadingBar from 'react-top-loading-bar'




export default class App extends Component {
  pageSize=5;
  apiKey=process.env.REACT_APP_NEWS_API

  state={
    progress:0
  }

  setProgress =(progress)=>{
    this.setState({progress:progress})
  }
  render() {
    return (
      <div>
        <Router>
          <Navbar />
          < ScrollToTop />
           <LoadingBar color="#2b19f1ff"  progress={this.state.progress} onLoaderFinished={()=> this.setProgress(0)}  />
      
          <Routes>
            <Route exact path="/" element={<News pageSize={5} country="us" category="general" apiKey={this.apiKey} setProgress={this.setProgress}/>} />
            <Route exact path="/business" element={<News pageSize={5} country="us" category="business" apiKey={this.apiKey} setProgress={this.setProgress}/>} />
            <Route exact path="/entertainment" element={<News pageSize={5} country="us" category="entertainment" apiKey={this.apiKey} setProgress={this.setProgress}/>} />
            <Route exact path="/technology" element={<News pageSize={5} country="us" category="technology"apiKey={this.apiKey} setProgress={this.setProgress} />} />
            <Route exact path="/sports" element={<News pageSize={5} country="us" category="sports" apiKey={this.apiKey} setProgress={this.setProgress} />} />
            <Route exact path="/science" element={<News pageSize={5} country="us" category="science" apiKey={this.apiKey} setProgress={this.setProgress} />} />
            <Route exact path="/health" element={<News pageSize={5} country="us" category="health" apiKey={this.apiKey} setProgress={this.setProgress} />} />
          </Routes>
        </Router>
      </div>
    )
  }
}
