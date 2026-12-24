export const inbox = 'partnerships@ivanpkchan.com';
export const subject = 'Tourism campaign inquiry';
export const campaigns = ['Destinations', 'Stays', 'Experiences', 'Other'];

export function inquiryText(data) {
  return [
    'Name: ' + data.name,
    'Email: ' + data.email,
    data.company && 'Company / Organization: ' + data.company,
    data.campaign && 'Campaign type: ' + data.campaign,
    data.timeline && 'Preferred timeline: ' + data.timeline,
  ].filter(Boolean).join('\n') + '\n\n' + data.project;
}
