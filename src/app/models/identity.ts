export class Identity {
  id: string;
  constructor(
    public last_name: string,
    public first_name: string,
    public username: string,

    //public createdAt: Date,
    //public snapshot: number,
  ) {
    this.id = crypto.randomUUID().substring(0, 8);
    console.log(this);
  }
  //addSnap(): void
  //{
  // this.snapshot++;
  // }
  // removeSnap(): void
  //{
  //this.snapshot--;
  //}
}
