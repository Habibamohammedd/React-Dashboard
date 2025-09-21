import React from 'react'
import avatar1 from './assets/avatar-icon.avif';
import avatar2 from './assets/avatar2.png';
import avatar3 from './assets/avatar3.jpg';

export default function Content() {
  return (
    <div className="content">
       
        <div>
          <h2 className="section-title">Your Projects</h2>
          <div className="projects">
            <div className="card">
              <h3>Super Cool Project</h3>
              <p>Sed tempus ut lacus ut scelerisque. Suspendisse sollicitudin nibh erat, id facilisis felis accumsan nec.</p>
              <div className="icons">
                <span><i className="far fa-star"></i></span>
                <span><i className="far fa-eye"></i></span>
                <span><i className="fas fa-share-nodes"></i></span>
              </div>
            </div>
            <div className="card">
              <h3>Less Cool Project</h3>
              <p>Nullam condimentum ipsum ut lectus vehicula consectetur. Quisque sed dolor tincidunt, consectetur sapien et.</p>
              <div className="icons">
                <span><i className="far fa-star"></i></span>
                <span><i className="far fa-eye"></i></span>
                <span><i className="fas fa-share-nodes"></i></span>
              </div>
            </div>
            <div className="card">
              <h3>Impossible App</h3>
              <p>In hac habitasse platea dictumst. Vivamus dictum rutrum arcu, a placerat velit sagittis id.</p>
              <div className="icons">
                <span><i className="far fa-star"></i></span>
                <span><i className="far fa-eye"></i></span>
                <span><i className="fas fa-share-nodes"></i></span>
              </div>
            </div>
            <div className="card">
              <h3>Easy Peasy App</h3>
              <p>Etiam cursus eros ac efficitur fringilla. Vestibulum dignissim urna eget accumsan aliquam.</p>
              <div className="icons">
                <span><i className="far fa-star"></i></span>
                <span><i className="far fa-eye"></i></span>
                <span><i className="fas fa-share-nodes"></i></span>
              </div>
            </div>
            <div className="card">
              <h3>Ad Blocker</h3>
              <p>Quisque eget rutrum nisl. Nam augue justo, cursus vitae metus vel, pharetra hendrerit felis.</p>
              <div className="icons">
                <span><i className="far fa-star"></i></span>
                <span><i className="far fa-eye"></i></span>
                <span><i className="fas fa-share-nodes"></i></span>
              </div>
            </div>
            <div className="card">
              <h3>Money Maker</h3>
              <p>Praesent convallis libero quis congue elementum. Nunc et faucibus sapien. Integer ac quam in enim.</p>
              <div className="icons">
                <span><i className="far fa-star"></i></span>
                <span><i className="far fa-eye"></i></span>
                <span><i className="fas fa-share-nodes"></i></span>
              </div>
            </div>
          </div>
        </div>

        <div className="rightbar">
          <h2 className="section-title">Announcements</h2>
          <div className="box top-box">
            <div className="announcement-item">
              <strong>Site Maintenance</strong>
              <p>Vestibulum condimentum tellus lacus, in accumsan elit maximus ac...</p>
            </div>
            <hr />
            <div className="announcement-item">
              <strong>Community Share Day</strong>
              <p>Nam vel lectus tincidunt, rutrum nulla eu, ornare libero...</p>
            </div>
            <hr />
            <div className="announcement-item">
              <strong>Updated Privacy Policy</strong>
              <p>Phasellus efficitur nisi eget elit consectetur, eget condimentum...</p>
            </div>
          </div>

          <h2 className="section-title">Trending</h2>
          <div className="box bottom-box">
            <p>
              <img src={avatar1}  alt="Tegan" className="trending-user"/>
              @tegan - World Peace Builder
            </p>
            <p>
              <img src={avatar3} alt="Morgan" className="trending-user"/>
              @morgan - Super Cool Project
            </p>
            <p>
              <img src={avatar1} alt="Kendall" className="trending-user"/>
              @kendall - Life Changing App
            </p>
            <p>
              <img src={avatar3} alt="Alex" className="trending-user"/>
              @alex - No Traffic Maker
            </p>
          </div>
        </div>
      </div>
  )
}
