import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getChildrenOfParent, getFees } from '../../services/db'
import LoadingSpinner from '../../components/LoadingSpinner'
import { CreditCard, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const STATUS_CONFIG = {
  PAID:    { label:'Paid',    icon:CheckCircle,  color:'text-green-600',  bg:'bg-green-50 dark:bg-green-900/20',   badge:'badge-green'  },
  PENDING: { label:'Pending', icon:Clock,        color:'text-yellow-600', bg:'bg-yellow-50 dark:bg-yellow-900/20', badge:'badge-yellow' },
  OVERDUE: { label:'Overdue', icon:AlertTriangle,color:'text-red-600',    bg:'bg-red-50 dark:bg-red-900/20',       badge:'badge-red'    },
}

export default function ParentFees() {
  const { profile } = useAuth()
  const [children, setChildren] = useState([])
  const [selected, setSelected] = useState(null)
  const [fees, setFees]         = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    if (!profile?.id) return
    getChildrenOfParent(profile.id).then(kids => {
      setChildren(kids); if (kids.length) setSelected(kids[0].id); setLoading(false)
    })
  }, [profile?.id])

  useEffect(() => { if (selected) getFees(selected).then(setFees) }, [selected])

  if (loading) return <LoadingSpinner />

  const totalPaid = fees.filter(f=>f.status==='PAID').reduce((s,f)=>s+f.amount,0)
  const totalDue  = fees.filter(f=>f.status!=='PAID').reduce((s,f)=>s+f.amount,0)
  const hasOverdue = fees.some(f=>f.status==='OVERDUE')

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Fee Management</h2>
        <div className="flex gap-2">
          {children.map(c => (
            <button key={c.id} onClick={() => setSelected(c.id)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${selected===c.id?'bg-primary-600 text-white':'btn-secondary'}`}>
              {c.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {hasOverdue && (
        <div className="card border-l-4 border-l-red-500 bg-red-50 dark:bg-red-900/10">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-500" />
            <p className="font-semibold text-red-700 dark:text-red-400">Fee Overdue Alert</p>
          </div>
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">There are overdue fees. Please clear them to avoid penalties.</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center bg-green-50 dark:bg-green-900/20">
          <CreditCard size={20} className="text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Total Paid</p>
        </div>
        <div className={`card text-center ${hasOverdue?'bg-red-50 dark:bg-red-900/20':'bg-yellow-50 dark:bg-yellow-900/20'}`}>
          <CreditCard size={20} className={`mx-auto mb-2 ${hasOverdue?'text-red-600':'text-yellow-600'}`} />
          <p className={`text-2xl font-bold ${hasOverdue?'text-red-600':'text-yellow-600'}`}>₹{totalDue.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Amount Due</p>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Term-wise Breakdown</h3>
        <div className="space-y-3">
          {fees.map(fee => {
            const cfg = STATUS_CONFIG[fee.status]
            const Icon = cfg.icon
            return (
              <div key={fee.id} className={`flex items-center justify-between p-4 rounded-xl ${cfg.bg}`}>
                <div className="flex items-center gap-3">
                  <Icon size={20} className={cfg.color} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{fee.term}</p>
                    <p className="text-sm text-gray-500">₹{fee.amount.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={cfg.badge}>{cfg.label}</span>
                  {fee.status !== 'PAID' && <button className="block mt-1 text-xs text-primary-600 hover:underline">Pay Now</button>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

