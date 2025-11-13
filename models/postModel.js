import { model, models, Schema } from "mongoose";

const postSchema = new Schema({
    title:String,
    discription: String,
    image: String,
    Created_at: String,
  },{ toJSON: { virtuals: true } }
);

postSchema.virtual("created_at_formatted").get(function () {
  return changeDateFormat(this.Created_at);
});

function changeDateFormat(date_str) {
  const date = new Date(date_str);
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return `${months[date.getMonth()]} ${date.getMonth()}, ${date.getFullYear()}`
}

const postModel = models.Post || model("Post", postSchema);

export default postModel;