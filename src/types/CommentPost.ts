export interface CommentPost {
  _id: string;
  content: string;
  commentCreator: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
  repliesCount: number;
}


 export type CommentFormValues = {
  content: string;
 image: FileList;


  imageSrc: string;
  _id: string;
  commentCreator: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
  repliesCount: number;





  }






 export type CommentUI = {
   _id: string;
  content: string;
  imageSrc?: string;

  commentCreator: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };

  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
  repliesCount: number;
};
