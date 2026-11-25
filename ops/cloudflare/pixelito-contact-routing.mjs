export default {
  async email(message, env) {
    const recipients = [env.CONTACT_MATHIS, env.CONTACT_RAPHAEL];
    const results = await Promise.allSettled(recipients.map(async recipient => {
      await message.forward(recipient);
    }));
    const failures = results.filter(result => result.status === 'rejected').length;
    if (failures === recipients.length) {
      throw new Error('Pixelito contact forwarding failed for both destinations');
    }
    if (failures > 0) {
      console.warn('Pixelito contact forwarding failed for one destination');
    }
  },
};
