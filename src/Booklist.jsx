    import React, { useEffect, useState } from 'react';
    import { useLoaderData } from 'react-router-dom';
    import {getstorelist,getfromwishlist } from './Components/Js-File/AdtoDB';
import Book from './Components/Book';

    const Booklist = () => {
        const AllBooks=useLoaderData();
        const [books,setbooks]=useState([])
        const [wishlist,setwishlist]=useState([])
        useEffect(()=>{
    const storereadlist=getstorelist()
    const listinint=storereadlist.map(id=> parseInt(id))
    const readbooklist=AllBooks.filter(book=>listinint.includes(book.bookId))
    setbooks(readbooklist)
     const getwishlist=getfromwishlist();
     const convertInt=getwishlist.map(list=>parseInt(list))
     const wishlist=AllBooks.filter(list=>convertInt.includes(list.bookId))
     setwishlist(wishlist)
        },[])

       
      
        return (
            <div>
                {/* name of each tab group should be unique */}
    <div className="tabs tabs-border">
    <input type="radio" name="my_tabs_2" className="tab" aria-label="Read Book" defaultChecked />
    <div className="tab-content border-base-300 bg-base-100 p-10">
       <h3> Book I read:{books.length} </h3> 
       {
        books.map(book=> <Book book={book}></Book>)
       }
        </div>

    <input type="radio" name="my_tabs_2" className="tab" aria-label="Wish List"  />
    <div className="tab-content border-base-300 bg-base-100 p-10">
        {
            wishlist.map(book=> <Book book={book}></Book>)
        }
    </div>


    </div>
            </div>
        );
    };

    export default Booklist;