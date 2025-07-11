import { FileText, Calendar, Mail, CreditCard, Users, BarChart3 } from "lucide-react"

export const features = [
  {
    icon: CreditCard,
    title: "Invoice & Payments",
    description: "Create professional invoices with Stripe integration for seamless payments",
    color: "text-blue-400"
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Calendar integration with Google Calendar sync and public booking links",
    color: "text-green-400"
  },
  {
    icon: Mail,
    title: "Automated Follow-ups",
    description: "Never miss a follow-up with automated email sequences and tracking",
    color: "text-purple-400"
  },
  {
    icon: FileText,
    title: "Proposals & Contracts",
    description: "Ready-to-use templates for proposals and contracts to close deals faster",
    color: "text-orange-400"
  },
  {
    icon: Users,
    title: "Client CRM",
    description: "Keep track of client details, project status, and communication history",
    color: "text-pink-400"
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track payments, meetings, and business growth with detailed analytics",
    color: "text-yellow-400"
  }
]

export const competitors = [
  {
    name: "Bonsai",
    pros: ["All-in-one platform", "Premium UX"],
    cons: ["Expensive ($39/mo)", "Feature-heavy for small freelancers"],
    pricing: "$39/month"
  },
  {
    name: "HoneyBook",
    pros: ["Client management", "Payments & contracts"],
    cons: ["Heavy for small freelancers", "$19/mo minimum"],
    pricing: "$19/month"
  },
  {
    name: "Dubsado",
    pros: ["Highly customizable", "Workflow automation"],
    cons: ["Complex setup", "Steep learning curve"],
    pricing: "$35/month"
  },
  {
    name: "SoloSuite",
    pros: ["Lean & focused", "Quick setup", "Affordable"],
    cons: ["New platform"],
    pricing: "$12/month",
    highlight: true
  }
]

export const pricing = {
  free: {
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      "Up to 3 clients",
      "5 invoices per month",
      "Basic scheduling",
      "Email support"
    ],
    cta: "Get Started Free",
    popular: false
  },
  pro: {
    name: "Pro",
    price: "$12",
    period: "per month",
    features: [
      "Unlimited clients",
      "Unlimited invoices",
      "Advanced scheduling",
      "Automated follow-ups",
      "Proposal templates",
      "Priority support"
    ],
    cta: "Start Pro Trial",
    popular: true
  },
  enterprise: {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    features: [
      "Everything in Pro",
      "Custom integrations",
      "White-label solution",
      "Dedicated support",
      "SLA guarantee"
    ],
    cta: "Contact Sales",
    popular: false
  }
}
