import React, { Component } from 'react';
import PropTypes from 'prop-types';

class Book extends Component {
  render() {
    return (
      <div>
        
        <h1>{this.props.title}</h1>
        <p>{this.props.author}</p>
        <p>{this.props.price}</p>
      </div>
    );
  }
}


Book.propTypes = {
  title: PropTypes.string,
  author: PropTypes.string,
  price: PropTypes.number
};


Book.defaultProps = {
  title: "title",
  author: "author",
  price: 0
};

export default Book;