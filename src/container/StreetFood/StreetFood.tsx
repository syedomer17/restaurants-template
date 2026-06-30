import React from 'react';
import { motion, useInView } from 'framer-motion';

import { SubHeading, MenuItem } from '../../components';
import { data } from '../../constants';
import './StreetFood.css';

const easeSmooth = [0.65, 0, 0.35, 1] as const;

const StreetFood = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <div ref={ref} className="app__streetFood flex__center section__padding" id="street-food">
      <motion.div
        className="app__streetFood-title"
        initial={{ opacity: 0, y: -32 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: easeSmooth }}
      >
        <SubHeading title="Antojitos" />
        <h1 className="headtext__cormorant">Street Food</h1>
      </motion.div>

      <div className="app__streetFood-menu">
        <motion.div
          className="app__streetFood-menu_col flex__center"
          initial={{ opacity: 0, x: -56 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: easeSmooth, delay: 0.1 }}
        >
          <p className="app__streetFood-menu_heading">Favorites</p>
          <div className="app__streetFood_menu_items">
            {data.streetFoodLeft.map((item, index) => (
              <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="app__streetFood-menu_col flex__center"
          initial={{ opacity: 0, x: 56 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: easeSmooth, delay: 0.1 }}
        >
          <p className="app__streetFood-menu_heading">Frutas y Más</p>
          <div className="app__streetFood_menu_items">
            {data.streetFoodRight.map((item, index) => (
              <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StreetFood;
