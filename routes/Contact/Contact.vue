<script setup lang="ts">
import { ref } from "vue";

const formData = ref({
   name: "",
   email: "",
   subject: "",
   message: "",
});

const submitted = ref(false);

const submitForm = () => {
   if (formData.value.name && formData.value.email && formData.value.message) {
      submitted.value = true;
      // In a real app, this would send the form data to a server
      setTimeout(() => {
         submitted.value = false;
         formData.value = { name: "", email: "", subject: "", message: "" };
      }, 3000);
   }
};
</script>

<template>
   <main class="Contact">
      <section class="Section">
         <h1 class="Heading">Contact Us</h1>
         <p class="Paragraph">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
         
         <div v-if="submitted" class="SuccessMessage">
            <p>✓ Thank you for your message! We'll get back to you soon.</p>
         </div>
         
         <form v-else @submit.prevent="submitForm" class="ContactForm">
            <div class="FormField">
               <label for="name">Name</label>
               <input
                  id="name"
                  v-model="formData.name"
                  type="text"
                  placeholder="Your name"
                  required
               />
            </div>
            
            <div class="FormField">
               <label for="email">Email</label>
               <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  placeholder="your@email.com"
                  required
               />
            </div>
            
            <div class="FormField">
               <label for="subject">Subject</label>
               <input
                  id="subject"
                  v-model="formData.subject"
                  type="text"
                  placeholder="What is this about?"
               />
            </div>
            
            <div class="FormField">
               <label for="message">Message</label>
               <textarea
                  id="message"
                  v-model="formData.message"
                  placeholder="Your message..."
                  rows="5"
                  required
               ></textarea>
            </div>
            
            <button type="submit" class="SubmitButton">Send Message</button>
         </form>
         
         <div class="ContactInfo">
            <h2>Other Ways to Reach Us</h2>
            <div class="InfoGrid">
               <div class="InfoItem">
                  <h3>Email</h3>
                  <p>support@logiproof.com</p>
               </div>
               <div class="InfoItem">
                  <h3>Phone</h3>
                  <p>+234 123 456 7890</p>
               </div>
               <div class="InfoItem">
                  <h3>Address</h3>
                  <p>Lagos, Nigeria</p>
               </div>
            </div>
         </div>
      </section>
   </main>
</template>

<style scoped>
.Contact {
   min-height: 100vh;
   padding: calc(var(--Header-Size) + 40px) 20px 200px;
}

.Section {
   max-width: 800px;
   margin: 0 auto;
}

.Heading {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 48px;
   font-weight: 700;
   color: var(--Primary-Blue);
   margin-bottom: 16px;
   text-align: center;
}

.Paragraph {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 18px;
   color: #6B7280;
   text-align: center;
   margin-bottom: 40px;
}

.SuccessMessage {
   background-color: #10B981;
   color: white;
   padding: 20px;
   border-radius: 10px;
   text-align: center;
   margin-bottom: 30px;
   font-size: 18px;
   font-weight: 600;
}

.ContactForm {
   background-color: white;
   padding: 30px;
   border-radius: 15px;
   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
   margin-bottom: 40px;
}

.FormField {
   margin-bottom: 20px;
}

.FormField label {
   display: block;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   font-weight: 700;
   color: var(--Primary-Blue);
   margin-bottom: 8px;
}

.FormField input,
.FormField textarea {
   width: 100%;
   padding: 12px 16px;
   font-size: 16px;
   border: 2px solid var(--Primary-Blue);
   border-radius: 8px;
   outline: none;
   transition: border-color 0.3s;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
}

.FormField input:focus,
.FormField textarea:focus {
   border-color: #3B82F6;
}

.FormField textarea {
   resize: vertical;
}

.SubmitButton {
   width: 100%;
   padding: 16px;
   font-size: 16px;
   font-weight: 700;
   background-color: var(--Primary-Blue);
   color: white;
   border: none;
   border-radius: 8px;
   cursor: pointer;
   transition: background-color 0.3s;
}

.SubmitButton:hover {
   background-color: #3B82F6;
}

.ContactInfo {
   background-color: white;
   padding: 30px;
   border-radius: 15px;
   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.ContactInfo h2 {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 24px;
   font-weight: 700;
   color: var(--Primary-Blue);
   margin-bottom: 20px;
   text-align: center;
}

.InfoGrid {
   display: grid;
   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
   gap: 20px;
}

.InfoItem {
   text-align: center;
   padding: 20px;
   background-color: var(--Secondary-Gray);
   border-radius: 10px;
}

.InfoItem h3 {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   font-weight: 700;
   color: #6B7280;
   margin: 0 0 8px 0;
   text-transform: uppercase;
}

.InfoItem p {
   font-size: 18px;
   font-weight: 600;
   color: var(--Primary-Blue);
   margin: 0;
}

@media (max-width: 768px) {
   .Heading {
      font-size: 36px;
   }

   .Paragraph {
      font-size: 16px;
   }

   .ContactForm {
      padding: 20px;
   }

   .InfoGrid {
      grid-template-columns: 1fr;
   }
}

@media (max-width: 480px) {
   .Heading {
      font-size: 28px;
   }

   .Paragraph {
      font-size: 14px;
   }

   .ContactForm {
      padding: 15px;
   }
}
</style>
