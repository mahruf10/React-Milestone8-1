
import { useLoaderData, useParams } from 'react-router-dom';
import { PiBookmarksFill } from "react-icons/pi";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { addtostorelist,Adtomarklist } from './Js-File/AdtoDB';


const BookDetails = () => {
    const{ BookId}=useParams()
    const data=useLoaderData()
    const id=parseInt(BookId)
    
    
const handlemarkasread=(id)=>{
 addtostorelist(id)
}
 const handlewishlist=(id)=>{
Adtomarklist(id);
 }

    const book=data.find(book=>book.bookId===id)
    // console.log(book);
    const {bookName,image,review,author,category}=book
    return (
        <div>
          <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row">
    <img
      src={image}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">{bookName}</h1>
      <p className='ml-8 mt-4 text-yellow-400'>By:{author}</p>
    <div className='border-1 border-dashed mt-5'></div>
    <p className='text-center'>{category}</p>
    <div className='border-1 border-dashed'></div>
      <p className="py-6">
       <span className='font-bold text-2xl text-green-600'>Review:</span> {review}
      </p>
      <div className='flex gap-5 ml-7'>
        <button onClick={()=>handlemarkasread(BookId)} class="btn btn-soft btn-accent">Mark As Read <IoCheckmarkCircleOutline /></button>
      <button onClick={()=>handlewishlist(BookId)} className="btn btn-soft btn-success">Add WishList <PiBookmarksFill /></button>
      </div>
      
    </div>
  </div>
</div>
        </div>
    );
};

export default BookDetails;