import React from 'react';
import homeimg from '../assets/books.jpg'
import Books from './Books';
const Homebanner = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={homeimg}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold ml-7">Books to freshen up your bookshelf</h1>
     
      <button className="btn btn-primary mx-20 my-15">View the list</button>
    </div>
  </div>
  
</div>
<Books></Books>
        </div>
       
    );
};

export default Homebanner;