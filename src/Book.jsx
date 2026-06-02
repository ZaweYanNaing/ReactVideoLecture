import React from 'react';
import PropTypes from 'prop-types';


const Book = ({ title = "title", author = "author", price = 0 }) => {
  return (
    <div>
      <h1>{title}</h1>
      <p>{author}</p>
      <p>{price}</p>
    </div>
  );
};

Book.propTypes = {
  title: PropTypes.string,
  author: PropTypes.string,
  price: PropTypes.number
};

export default Book;        