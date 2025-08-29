import React from 'react';
import { FaRegStar } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Book = ({book}) => {
  
    const{bookName,author,image,rating,tags,category,bookId}=book
   
    return (
        
<Link to={`/books/${bookId}`}>
 <div className="card bg-base-100 w-96 p-6 shadow-sm '>
    <img">
  <figure className='bg-gray-200 py-8 rounded-lg'>
    <img
      src={image}
      className='h-[196px]'
       />
  </figure>

  <div className="card-body">
    <div className='flex gap-4 ml-8'>
         {
        tags.map(tag=><button className='btn btn-xs bg-green-200 text-amber-800'>{tag}</button>)
    }
    </div>
   
    <h2 className="card-title">
      {bookName}
      <div className="badge badge-secondary ">Rating:{rating}<FaRegStar /></div>
    </h2>
    <p>By: {author} </p>
    <div className='border-1 border-dashed'></div>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      
    </div>
  </div>
</div>
</Link>
          
        
    );
};

export default Book;