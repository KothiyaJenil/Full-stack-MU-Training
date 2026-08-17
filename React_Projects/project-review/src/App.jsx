// import { useEffect, useState } from "react";
// import "./app.css"
// import reviews from "./data";

import { Cart } from "./Cart";

// function App() {

//   const [curReviewIdx, setCurReviewIdx] = useState(0);

//   const curReview = reviews[curReviewIdx]

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurReviewIdx((prevIdx) => (prevIdx + 1) % reviews.length);
//       console.log(curReviewIdx);
//     }, 2000);

//     return () => clearInterval(interval)

//   }, [reviews]);


//   return (
//     <>
//       <main>
//         <section className="container">
//           <div className="title">
//             <h2>our reviews</h2>
//             <div className="underline"></div>
//           </div>
//           <article className="review">
//             <div className="img-container">
//               <img src={curReview.img} id="person-img" alt="" />
//             </div>
//             <h4 id="author">{curReview.name}</h4>
//             <p id="job">{curReview.job}</p>
//             <p id="info">
//               {curReview.text}

//             </p>
//             <div className="button-container">
//               <button className="prev-btn" onClick={() => { setCurReviewIdx((curReviewIdx - 1 + reviews.length) % reviews.length) }}>
//                 <i className="fas fa-chevron-left"></i>
//               </button>
//               <button className="next-btn" onClick={() => setCurReviewIdx((curReviewIdx + 1) % reviews.length)}>
//                 <i className="fas fa-chevron-right"></i>
//               </button>
//             </div>
//             <button className="random-btn">surprise me</button>
//           </article>
//         </section>
//       </main>
//     </>
//   )
// }


// export default App;



function App() {
  return(
    <>
      <Cart/>
    </>
  )
}


export default App;
