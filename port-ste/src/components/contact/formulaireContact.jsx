// import React from 'react';

// export function ContactForm() {

    
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const data = new FormData(e.target);
//     console.log("Nom:", data.get("name"));
//     console.log("Email:", data.get("email"));
//     console.log("Message:", data.get("message"));
//   };


//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <label>Nom</label>
//         <input type="text" name="name" required />
//       </div>

//       <div>
//         <label>Email</label>
//         <input type="email" name="email" required />
//       </div>

//       <div>
//         <label>Message</label>
//         <textarea name="message" required />
//       </div>

//       <button type="submit">Envoyer</button>
//     </form>
//   );
// }

import "./formulaireContact.css"
import React from 'react';

export function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    console.log("Nom:", data.get("name"));
    console.log("Email:", data.get("email"));
    console.log("Message:", data.get("message"));
  };

  return (
    <form onSubmit={handleSubmit} className="form-main">
      <div className="form-group">
        <label>Nom</label>
        <input type="text" name="name" required />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="email" name="email" required />
      </div>

      <div className="form-group">
        <label>Message</label>
        <textarea name="message" rows="5" required />
      </div>

      <button type="submit" className="form-submit-btn">Envoyer</button>
    </form>
  );
}