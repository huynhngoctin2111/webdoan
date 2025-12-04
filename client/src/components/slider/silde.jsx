import React, { Fragment } from 'react'

import { StartSlider } from '../../until/slideshow';

export default function Silde() {
 StartSlider();

  return (
    <Fragment>
       <section class="homepage-banner">
            <section>
                <div class="banner-slide"> 
                    <img  class="slide-img" src="../Images/bannergaran1.jpg" alt="slide" />
                    <img  class="slide-img" src="../Images/bannergaran2.jpg" alt="slide"/>
                    <img  class="slide-img" src="../Images/bannerhamburger1.jpg" alt="slide"/>
                    <img  class="slide-img" src="../Images/bannerpiza1.jpg" alt="slide"/>
                    <img  class="slide-img" src="../Images/aboutdoanbanner.jpg" alt="slide"/>

                </div>
            </section>
        </section>
    </Fragment>
  )
}

