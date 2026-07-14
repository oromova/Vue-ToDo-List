const app=Vue.createApp({

  data(){
    return{
      name: '',
      email: '',
      job: "",
      users: [
        {id:1, name:"Akbar", email: "akbar@gmail.com", job: "Android developer"}
      ],
      errorHandler: "",
      error:false,
      handleUserId: null
    }
  },
  methods: {
    addUser(){
      if(this.handleUserId!=null){
        let findUserById=this.users.find((user) => user.id == this.handleUserId)
        findUserById.name=this.name
        findUserById.email=this.email
        findUserById.job=this.job
        this.handleUserId=null 

        this.name=''
        this.email=''
        this.job=''
      }

      else if(this.name && this.email && this.job){
        let newUser={
        id:this.users.length+1,
        name:this.name,
        email:this.email,
        job:this.job
      }
      
      this.users.push(newUser)
      this.name=''
      this.email=''
      this.job=''
      }
      
      else {
        this.error=true
        this.errorHandler='Input is empty'
      }
    },

    deleteUser(id) {
      this.users=this.users.filter((user) => user.id!=id)
    },

    updateUser(id) {
      let findUserById=this.users.find((user)=>user.id==id)

      this.name=findUserById.name
      this.email=findUserById.email
      this.job=findUserById.job
      this.handleUserId=id
    }
  },

  computed:{
    reverseUsers(){
      return this.users.reverse()
    }

  }

}).mount('#main')