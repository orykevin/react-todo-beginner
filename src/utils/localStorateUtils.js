export const updateLocalStorage = (lists) => {
  localStorage.setItem("lists", JSON.stringify(lists));
};

export const getLocalStorage = () => {
  const listString = localStorage.getItem("lists");
  return listString ? JSON.parse(listString) : [];
};
