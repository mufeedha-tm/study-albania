export const getUniversities = () => {
  return JSON.parse(localStorage.getItem("universities")) || [];
};

export const saveUniversities = (data) => {
  localStorage.setItem("universities", JSON.stringify(data));
};

export const getCourses = () => {
  return JSON.parse(localStorage.getItem("courses")) || [];
};

export const saveCourses = (data) => {
  localStorage.setItem("courses", JSON.stringify(data));
};