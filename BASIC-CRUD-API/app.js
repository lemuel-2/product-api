import morgan from "morgan";

const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.use((res, res) => {
  res.statusCode(404).json({
    status: "fail",
    message: "Route not found"
  })
})

app.get("/", overview);

const port = 3000;

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
