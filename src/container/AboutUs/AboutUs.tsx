import React from 'react';
import { motion, useInView } from 'framer-motion';

import { images } from '../../constants';
import './AboutUs.css';

const easeSmooth = [0.65, 0, 0.35, 1] as const;

const AboutUs = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div ref={ref} className="app__aboutus app__bg flex__center section__padding" id="about">
      <div className="app__aboutus-overlay flex__center">
        <span className="app__aboutus-overlay-text">E</span>
      </div>

      <div className="app__aboutus-content flex__center">
        <motion.div
          className="app__aboutus-content_about"
          initial={{ opacity: 0, x: -48 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: easeSmooth }}
        >
          <h1 className="headtext__cormorant">Our Story</h1>
          <img src={images.spoon} alt="about_spoon" className="spoon__img" />
          <h3 className="p__cormorant" style={{ color: 'var(--color-golden)', margin: '1rem 0', textTransform: 'none', fontSize: '1.5rem' }}>Born in Spain, Shared with Love.</h3>
          <p className="p__opensans">¡El Sazón de Mamá! started generations ago in a small family kitchen in Andalusia. Mamá always believed that food tastes better when it is shared with laughter and a crowded table. When we moved here, we brought her heavily annotated notebook of handwritten recipes, her favorite cast-iron paella pans, and an unyielding commitment to fresh, locally sourced ingredients. Today, her children run the kitchen, but Mamá still drops by to ensure the broth is perfectly seasoned.</p>
          <button type="button" className="custom__button">Know More</button>
        </motion.div>

        <motion.div
          className="app__aboutus-content_knife flex__center"
          style={{ transformOrigin: 'center bottom' }}
        >
          <motion.img
            src={images.knife}
            alt="about_knife"
            initial={{ opacity: 0, y: '80%' }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
          />
        </motion.div>

        <motion.div
          className="app__aboutus-content_history"
          initial={{ opacity: 0, x: 48 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: easeSmooth }}
        >
          <h1 className="headtext__cormorant">Our History</h1>
          <img src={images.spoon} alt="about_spoon" className="spoon__img" />
          <p className="p__opensans">Adipiscing tempus ullamcorper lobortis odio tellus arcu volutpat. Risus placerat morbi volutpat habitasse interdum mi aliquam In sed odio nec aliquet.</p>
          <button type="button" className="custom__button">Know More</button>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
