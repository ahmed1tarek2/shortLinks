import { Box } from "@chakra-ui/react";
import React from "react";
import Base from "../components/Base";
import ShortenLink from "../components/ShortenLink";
import Statistics from "../components/Statistics";
import Boost from "../components/Boost";

function Home() {
  return (
    <Box>
      <Base />
      <ShortenLink/>
      <Statistics/>
      <Boost/>  
    </Box>
  );
}

export default Home;
