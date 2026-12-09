/**
 * Kings & Queens Fine Fragrances — Central Site Configuration
 * Edit business details, shipping rates, and delivery estimates in this single file.
 */
window.KQ_CONFIG = {
  brandName: 'Kings & Queens Fine Fragrances',
  shortName: 'Kings & Queens',
  siteUrl: 'https://kingsandqueensfragrances.com.au',
  contact: {
    email: 'info@kingsandqueensfragrances.com.au',
    phone: '+61 000 000 000',
    phoneHref: 'tel:+61000000000',
    country: 'Australia',
    abn: 'ABN 12 345 678 901',
    supportHours: 'Monday – Friday, 9:00 AM – 5:00 PM AEST'
  },
  currency: {
    symbol: 'A$',
    code: 'AUD'
  },
  shipping: {
    freeThreshold: 150,
    standardRate: 12,
    expressRate: 20,
    dispatchWindow: '1–2 business days',
    deliveryEstimate: '3–5 business days Australia-wide',
    expressEstimate: '1–2 business days (Metro Australia)',
    courier: 'Australia Post & Express Courier',
    trackingProvider: 'Australia Post Tracking'
  },
  returns: {
    windowDays: '14 days',
    processingDays: '5–7 business days',
    policySummary: '14-day return eligibility on unopened items in original sealed packaging'
  },
  checkout: {
    gatewayStatus: 'Online payment gateway launching soon',
    giftWrapFee: 0,
    giftWrapLabel: 'Complimentary Royal Gift Wrapping'
  },
  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#'
  },
  reviews: []
};
