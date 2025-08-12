import { toast } from "react-toastify";

const getStoredReadList = () => {
  const storedListStr = localStorage.getItem('read-list');
  return storedListStr ? JSON.parse(storedListStr) : [];
};

const addToStoredReadList = (id) => {
  const storedList = getStoredReadList();
  if (storedList.includes(id)) {
    console.log(id, 'already exists in the read list');
  } else {
    storedList.push(id);
    localStorage.setItem('read-list', JSON.stringify(storedList));
    //ideally trigger toast from the component
    toast('This book is added to your read list.')
  }
};

const getStoredWishList = () => {
  const storedWishListStr = localStorage.getItem('wish-list');
  return storedWishListStr ? JSON.parse(storedWishListStr) : [];
};

const addToStoredWishList = (id) => {
  const storedList = getStoredWishList();
  if (storedList.includes(id)) {
    console.log(id, 'already exists in the wish list');
  } else {
    storedList.push(id);
    localStorage.setItem('wish-list', JSON.stringify(storedList));
  }
};

export { addToStoredReadList, addToStoredWishList, getStoredReadList, getStoredWishList };
