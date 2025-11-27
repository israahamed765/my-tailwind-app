import data from "./data";
import React from "react";
const App = () => {
  return (
    <section className="mx-auto capitalize p-10">
      <h5 class="text-green-500">our work</h5>
      <h1 class="text-3xl font-bold text-gray-900 mb-4">
        handled by exp <br />
        experthandled by expert
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
        {data.map((data, index) => (
          <div key={index} className="rounded-lg ">
            <img src={data.img} alt={data.title} className=" " />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{data.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {data.continue}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default App;
