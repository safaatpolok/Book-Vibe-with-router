import { useLoaderData, useParams } from "react-router-dom";
import { addToStoredReadList } from "../utlity/addToDb";


const BookDetails = () => {
  const { bookId } = useParams();
  const id = parseInt(bookId);
  const data = useLoaderData();
  const book = data.find(book => book.bookId === id)
  // console.log(data, book, bookId, id)

  const { bookId: currentBookId, image } = book;

  const handleMarkAsRead = (id) => {
    /**
     * 1.undastand what to store or save: =. bookId
     * 2.Where to store :database
     * 3.array,list,collection:
     * 4.check:it the book is already in the readList.
     * 5.if not ,then add the bok to the list
     * 6.if yes do not add the book
     */
    addToStoredReadList(id);

  }


  return (
    <div className="my-12">
      <h2>Book details:{bookId}</h2>
      <img className='w-36' src={image} alt="" />
      <br />
      <button onClick={() => handleMarkAsRead(bookId)} className="btn btn-outline mr-4 btn-accent">Mark as Read</button>
      <button className="btn btn-accent">Add to WishList</button>
    </div>
  );
};

export default BookDetails;