export type postCardI = {
  _id: string
  body: string
  image:string
  privacy: string
  user: {
    _id: string
    name: string
    username: string
    photo: string
  }
  sharedPost: any
  likes: Array<string>
  createdAt: string
  commentsCount: number
  topComment: {
    _id: string
    content: string
    commentCreator: {
      _id: string
      name: string
      username: string
      photo: string
    } | null;
    post: string
    parentComment: any
    likes: Array<any>
    createdAt: string
  }
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  bookmarked: boolean
}
