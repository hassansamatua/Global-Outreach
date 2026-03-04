import { supabase } from '@/lib/supabase'
import { Missionary } from '@/lib/types'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Image from 'next/image'

async function getMissionaries(): Promise<Missionary[]> {
  const { data, error } = await supabase
    .from('missionaries')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching missionaries:', error)
    return []
  }

  return data || []
}

export default async function MissionariesPage() {
  const missionaries = await getMissionaries()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Our Missionaries
        </h1>
        
        <div className="text-center mb-12">
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated men and women serving around the world through Global Outreach International.
          </p>
        </div>

        {missionaries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No missionaries are currently featured. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {missionaries.map((missionary) => (
              <div key={missionary.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="aspect-w-1 aspect-h-1 bg-gray-200">
                  {missionary.photo_url ? (
                    <Image
                      src={missionary.photo_url}
                      alt={missionary.name}
                      width={400}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <div className="w-full h-64 bg-gray-300 flex items-center justify-center">
                      <span className="text-gray-500">No photo available</span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {missionary.name}
                  </h3>
                  
                  <div className="text-sm text-gray-600 mb-4">
                    <p className="mb-1">
                      <span className="font-medium">Country:</span> {missionary.country}
                    </p>
                    <p className="mb-1">
                      <span className="font-medium">Ministry Focus:</span> {missionary.ministry_focus}
                    </p>
                  </div>
                  
                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {missionary.bio}
                  </p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Support Progress</span>
                      <span>
                        ${missionary.current_support.toLocaleString()} / ${missionary.support_goal.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{
                          width: `${Math.min((missionary.current_support / missionary.support_goal) * 100, 100)}%`
                        }}
                      />
                    </div>
                  </div>
                  
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                    Support {missionary.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
