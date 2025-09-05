import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaStarHalfAlt } from "react-icons/fa"; // ✅ Import stars

import featured1 from "../assets/featured1.png";
import featured2 from "../assets/featured2.png";
import featured3 from "../assets/featured3.png";

const courseImages = [featured1, featured2, featured3];

function Courses() {
  return (
    <div className="row">
      {courseImages.map((img, index) => (
        <div key={index} className="col-lg-4">
          <div className="properties properties2 mb-30">
            <div className="properties__card">
              {/* Image */}
              <div className="properties__img overlay1">
                <a href="#">
                  <img src={img} alt={`Course ${index + 1}`} />
                </a>
              </div>

              {/* Caption */}
              <div className="properties__caption">
                <p>User Experience</p>
                <h3>
                  <a href="#">
                    Fundamental of UX for Application design
                  </a>
                </h3>
                <p>
                  The automated process all your website tasks.
                  Discover tools and techniques to engage effectively
                  with vulnerable children and young people.
                </p>

                {/* Footer */}
                <div className="properties__footer d-flex justify-content-between align-items-center">
                  <div className="restaurant-name">
                    {/* ⭐ Rating */}
                    <div className="rating text-warning">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStarHalfAlt />
                    </div>
                    <p>
                      <span>(4.5)</span> based on 120
                    </p>
                  </div>

                  {/* Price */}
                  <div className="price">
                    <span>$135</span>
                  </div>
                </div>

                {/* Button */}
                <button className="border-btn border-btn2">
                  Find out more
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Courses;
