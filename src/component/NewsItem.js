import { getByTitle } from "@testing-library/dom";
import React, { Component } from "react";

export default class NewsItem extends Component {
  render() {
    let { title, description,ImageUrl,NewsUrl,author,date,source} = this.props;
    return (
      <div className="my-3">
        <div className="card" style={{width: "400px", height:"450px" ,backgroundColor: "#002f6c"}}>
          <img src={!ImageUrl ?"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8J1K88N_KFJufukx2n3ajyFV5TZFnwyb50Sa5_28ql7gDNTZMAZnHXfEXJtAVohO6H1Q&usqp=CAU":ImageUrl} 
          className="card-img-top" style={{height:'200px', width:'400px', borderRadius:"10px"}} alt="..." />
          <div className="card-body">
           <h5 className="card-title">
            {title} <span className="badge ">{source}</span>
          </h5>
            <p className="card-text">
              {description}
            </p>
            <p className="card-text"><small className="source"> By {author || "Unknown"} on  {new Date(date).toLocaleDateString("en-US", { day: "2-digit",  month: "short", year: "numeric" })}</small></p>
            <a rel="noreferrer" href={NewsUrl} className="btn btn-sm"style={{ backgroundColor:"white", color:'grey', fontWeight:"bold"}}> Read More
            </a>
          </div>
        </div>
        
      </div>

      
    );
  }
}
