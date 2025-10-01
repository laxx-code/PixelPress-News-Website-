

import React, { Component } from "react";
import NewsItem from "./NewsItem";
import sampleData from "../data/sample.json";
import Spinner from "./Spinner";
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component"
import LoadingBar from 'react-top-loading-bar'
// import loading from "./loading.gif";

export default class News extends Component {
  static defaultProps = {
  country: "in",
  pageSize: 8,
  category: "general",
};

static propTypes = {   // ✅ fix typo here
  country: PropTypes.string,
  category: PropTypes.string,
  pageSize: PropTypes.number,
};

  capitalize = (string)=>{
    return string.charAt(0).toUpperCase()+string.slice(1)
  };
  constructor(props) {
    super(props);
    this.state = {
      articles:[],  // articles: this.articles, // all news from JSON
      loading: false,
      page: 1,
      pageSize: 6, // articles per page
    totalResults:0, 
    };
    document.title =`${this.capitalize(this.props.category)} - NewsMonkey`
  }

async updateNews(){
  this.props.setProgress(10);
  const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    this.setState({loading: true})
    console.log("API Key:", this.props.apiKey);
    let data = await fetch(url);
    this.props.setProgress(30);
    let parsedData = await data.json();
    this.props.setProgress(70);
    console.log(parsedData);
    this.setState({ articles:parsedData.articles ,
      totalResults: parsedData.totalResults,loading:false 
    });
      this.props.setProgress(100);
}

async componentDidMount() {
  this.updateNews();
}

async componentDidUpdate(prevProps) {
  if (this.props.category !== prevProps.category) {
    this.setState({ page: 1, articles: [] }); // clear old news
    this.updateNews(); // fetch new news
  }
}


  // async componentDidMount() {
  //   // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=efd0e8b504584983b6b0cfe14a864baa&page1pageSize=${this.props.pageSize}`;
  //   // this.setState({loading: true});
  //   // let data = await fetch(url);
  //   // let parsedData = await data.json();

  //   // console.log(parsedData);
  //   // this.setState({articles: parsedData.articles,totalResults:parsedData.totalResults,loading:false});
  //    this.updateNews();
  // }

  handlePrevious = async () => {
   // let url =
  //     `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=efd0e8b504584983b6b0cfe14a864baa&page1pageSize=${this.props.pageSize}`;
  //   let data = await fetch(url);
  //   let parsedData = await data.json();
  //   console.log(parsedData);
  //   this.setState({articles:parsedData.articles});

  //   if (this.state.page > 1) {
  //     this.setState({ page: this.state.page - 1 });
    // }
   this.setState({page:this.state.page-1});
   this.updateNews();
  };

  handleNext = async () => {
  //  if (!(this.state.page + 1> Math.ceil(this.state.totalResults/this.props.pageSize))){

  //   let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=efd0e8b504584983b6b0cfe14a864baa&page1pageSize=${this.props.pageSize}`;
  //   this.setState({loading: true})
  //   let data = await fetch(url);
  //   let parsedData = await data.json();
  //   console.log(parsedData);
  //   this.setState({ page:this.state.page +1,articles:parsedData.articles ,loading:false });
  // }
    this.setState({page:this.state.page+1});
   this.updateNews();
}

fetchMoreData = async () => {
  const nextPage = this.state.page + 1;

  const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;

  let data = await fetch(url);
  let parsedData = await data.json();

  this.setState({
    page: nextPage,
    articles: this.state.articles.concat(parsedData.articles),
    totalResults: parsedData.totalResults,
  });
}
  render() {
    const {articles, page, pageSize } = this.state;

    // Calculate which articles to show for current page
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const visibleArticles = articles.slice(startIndex, endIndex);

    const maxPage = Math.ceil(articles.length / pageSize);
   
    return (
      <>
        <div style={{ margin: "30px 0px 0px"  }}><h2 className="text-center" >
          Top Headlines on {this.capitalize(this.props.category)}
        </h2>
        </div>

        <InfiniteScroll
          dataLength={articles.length}
          next={this.fetchMoreData}
          hasMore={articles.length < (this.state.totalResults || 0)}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {articles.map((element, index) => (
                <div className="col-md-4 my-2" key={element.url || index}>
                  <NewsItem
                    title={element.title ? String(element.title).slice(0, 45) : "No Title"}
                    description={
                      element.description
                        ? String(element.description).slice(0, 88)
                        : "No Description"
                    }
                    ImageUrl={
                      element.urlToImage
                        ? element.urlToImage
                        : "https://via.placeholder.com/150"
                    }
                    NewsUrl={element.url || "#"}
                    author={element.author || "Unknown"}
                    date={element.publishedAt || new Date().toISOString()}
                    source={element.source?.name || "Unknown Source"}
                  />
                </div>
              ))}
            </div>
          </div>
        </InfiniteScroll>
      </>
    );
  }
}





