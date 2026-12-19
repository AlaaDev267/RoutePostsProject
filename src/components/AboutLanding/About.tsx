

export default function About() {

//data cards about card project


const cardInfo = [
  {
    num: 2012,
    value: "Founded",
  },
  {
    num: "40K+",
    value: "Graduates",
  },
  {
    num: "50+",
    value: "Partner Companies",
  },
  {
    num: 5,
    value: "Branches",
  },
  {
    num: 20,
    value: "Diplomas Available",
  },
];

  return (
<>
<section className="about-page p-4">

<h1 className="font-bold text-5xl primary-text mb-3">
  Route Posts
</h1>
<p className="secondary-text font-medium text-2xl">
  Connect with friends and the world around you on Route Posts.
</p>
<div className="card-about bg-[var(--bg-white)] p-5 mt-8 rounded-2xl border-color shadow-lg  w-fit">
  <h2 className="primary-text font-extrabold  text-lg uppercase">
    About Route Academy
  </h2>
  <p className="secondary-text font-bold mt-1 text-xl ">
    Egypt's Leading IT Training Center Since 2012
  </p>
  <p className="text-accent mt-2 font-medium">
    Route Academy is the premier IT training center in Egypt, established in 2012. We specialize in delivering high-quality training courses in programming, web development, and application development. We've identified the unique challenges people may face when learning new technology and made efforts to provide strategies to overcome them
  </p>
   <div className="grid grid-cols-2 md:grid-cols-3 mt-4 gap-2">
{cardInfo.map( card =>


    <div className="bg-card rounded-xl border-color shadow-sm">
      <h6 className="primary-text font-bold p-3 text-lg" >
 {card.num}
      </h6>
      <p className="text-accent mx-3 font-bold -mt-3 mb-2">
        {card.value}
      </p>

    </div>
)}
</div>



</div>



</section>











</>
  )
}
