import { CheckCircle } from 'lucide-react'

export default function FeatureItem({ title, description, icon: Icon = CheckCircle }) {
  return (
    <div className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-primary-100 transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-600 flex items-center justify-center mb-4 group-hover:from-primary-600 group-hover:to-primary-500 group-hover:text-white transition-all duration-300">
        <Icon size={22} />
      </div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  )
}
