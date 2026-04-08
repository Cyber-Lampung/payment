import server from "./app";

const PORT = process.env.PORT;

server.listen(parseInt(PORT), () => {
  console.log("server berjalan pada port : " + PORT);
});
