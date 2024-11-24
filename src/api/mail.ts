'use server'
const API_URL: string | undefined = process.env.API_URL

export async function sendmail(mail : mail) {
    const response = await fetch(API_URL + 'mail/send', {
        method: 'POST',
        headers: {
            Accept: "application/json",
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(mail), 
      });
    
      if   
     (!response.ok) {
        console.error('Failed to send email');
      } else {
        console.log('Email sent successfully');
      }
}