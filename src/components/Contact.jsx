const Contact = () => {
  return (
    <div>
      <h1 className="getname" id="get">Get in touch</h1>
      <h4 className="belowget">
        Do you have a project in your mind, contact me here
      </h4>

      <section className="getin">
        <div className="leftgetdiv">
          <div className="leftinsiddiv">
            <h1>Find Me</h1>
            <h3>
              <i className="fa-regular fa-envelope"></i> Email: Satyajeetjena88@gmail.com
            </h3>
            <h3>
              <i className="fa-solid fa-phone"></i> Tel: +91 6372420808
            </h3>
          </div>
        </div>

        <div className="rightgetdiv">
          <form action="">
            <input type="text" placeholder="Name" className="names" />
            <input type="text" placeholder="Email" className="texts" /> <br />
            <textarea className="mess" placeholder="Write your message..."></textarea>
            <button className="send">
              Send <i className="fa-regular fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
