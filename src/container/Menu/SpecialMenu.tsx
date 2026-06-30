import React from 'react';
import { motion, useInView } from 'framer-motion';

import { SubHeading, MenuItem } from '../../components';
import { data } from '../../constants';
import './SpecialMenu.css';

const easeSmooth = [0.65, 0, 0.35, 1] as const;

const SpecialMenu = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <div ref={ref} className="app__specialMenu flex__center section__padding" id="menu">
      <motion.div
        className="app__specialMenu-title"
        initial={{ opacity: 0, y: -32 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: easeSmooth }}
      >
        <SubHeading title="Sabor que nos representa" />
        <h1 className="headtext__cormorant">Menú Típico Salvadoreño</h1>
      </motion.div>

      <div className="app__specialMenu-menu">
        {/* Desayuno */}
        <motion.div
          className="app__specialMenu-menu_col flex__center"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: easeSmooth, delay: 0.05 }}
        >
          <p className="app__specialMenu-menu_heading">Desayuno</p>
          <div className="app__specialMenu_menu_items">
            {data.desayuno.map((item, index) => (
              <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
            ))}
          </div>
        </motion.div>

        {/* Sopas */}
        <motion.div
          className="app__specialMenu-menu_col flex__center"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: easeSmooth, delay: 0.1 }}
        >
          <p className="app__specialMenu-menu_heading">Sopas</p>
          <div className="app__specialMenu_menu_items">
            {data.sopas.map((item, index) => (
              <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
            ))}
          </div>
        </motion.div>

        {/* Platillos (Main Course) */}
        <motion.div
          className="app__specialMenu-menu_col flex__center"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: easeSmooth, delay: 0.15 }}
        >
          <p className="app__specialMenu-menu_heading">Platillos</p>
          <div className="app__specialMenu_menu_items">
            {data.platillos.map((item, index) => (
              <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
            ))}
          </div>
        </motion.div>

        {/* Especiales */}
        <motion.div
          className="app__specialMenu-menu_col flex__center"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: easeSmooth, delay: 0.2 }}
        >
          <p className="app__specialMenu-menu_heading">Especiales</p>
          <div className="app__specialMenu_menu_items">
            {data.especiales.map((item, index) => (
              <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ marginTop: 15 }}
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: easeSmooth, delay: 0.3 }}
      >
        <button type="button" className="custom__button">View More</button>
      </motion.div>
    </div>
  );
};

export default SpecialMenu;
