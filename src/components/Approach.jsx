import React from 'react';
import { Routes, Route } from 'react-router-dom';

import ApproachNavbar from './ApproachNavbar';
import Approach1 from './Approach1';
import Approach2 from './Approach2';
import Approach3 from './Approach3';
import ApproachIntro from './ApproachIntro';

const Approach = () => {
  return (
    <div>
      <ApproachNavbar />
      <ApproachIntro />

      <Routes>
        <Route path="1" element={<Approach1 />} />
        <Route path="2" element={<Approach2 />} />
        <Route path="3" element={<Approach3 />} />
      </Routes>
    </div>
  );
};

export default Approach;
