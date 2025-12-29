import "./App.css";
import Img_card from "./components/Img_card";
import c1 from "./images/c1.jpg";
import c2 from "./images/c2.jpg";
import c3 from "./images/c3.jpg";
import c4 from "./images/c4.jpg";
import c5 from "./images/c5.jpg";
import c6 from "./images/c6.jpg";

function App() {
  let img_obj = [
    { path: c1, name: "Image 1", desc: "Description" },
    { path: c2, name: "Image 2", desc: "Description" },
    { path: c3, name: "Image 3", desc: "Description" },
    { path: c4, name: "Image 4", desc: "Description" },
    { path: c5, name: "Image 5", desc: "Description" },
    { path: c6, name: "Image 6", desc: "Description" },
  ];
  return (
    <>
      <h1>Image Gallery</h1>
      <div className="container">
        {img_obj.map((img) => {
          return (
            <Img_card
              path={img.path}
              name={img.name}
              desc={img.desc}
            ></Img_card>
          );
        })}
      </div>
    </>
  );
}

export default App;
