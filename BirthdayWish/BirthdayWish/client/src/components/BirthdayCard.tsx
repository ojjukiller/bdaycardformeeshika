import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns'
import meeshikaPhoto from '@assets/2378d247-bb55-4030-adef-c56cc0f64c88_1755625169492.jpg'
import flowerBackground from '@assets/random_flower_by_addictedtobonjovi-d5sq2a8_1755627436454.jpg'

const BirthdayCard = () => {
  // ========================================
  // 📝 EASY TEXT CUSTOMIZATION SECTION
  // ========================================
  // You can easily modify any text here without touching the complex code below!
  
  const BIRTHDAY_MESSAGES = {
    // Main title and name
    mainTitle: "Happy 16th Birthday",
    name: "Meeshika",
    
    // Age calculator section
    ageCalculatorTitle: "making this world better from:",
    
    // Main birthday message
    mainMessage: "hope your day goes as everything u wanted it to be :))"
  }
  
  // Birth date (you can change this if needed)
  const birthDate = new Date('2008-08-19') // August 19, 2008
  
  // ========================================
  // 🎨 END OF CUSTOMIZATION SECTION
  // ========================================

  const [ageStats, setAgeStats] = useState({ days: 0, hours: 0, minutes: 0 })

  // Flower background

  useEffect(() => {
    const calculateAge = () => {
      const now = new Date()
      const days = differenceInDays(now, birthDate)
      const hours = differenceInHours(now, birthDate)
      const minutes = differenceInMinutes(now, birthDate)
      setAgeStats({ days, hours, minutes })
    }

    calculateAge()
    const interval = setInterval(calculateAge, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  // Single flower background image

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Flower background */}
      <div className="fixed inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${flowerBackground}')` }}
          data-testid="flower-background"
        />

      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-start px-8 py-8">
          <div className="max-w-md">
            {/* Simple centered layout */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-center"
              data-testid="main-content"
            >
              <div className="bg-black p-5 lg:p-7 shadow-sm border border-gray-600">
                {/* Photo first, more natural placement */}
                <div className="mb-5">
                  <img
                    src={meeshikaPhoto}
                    alt="Meeshika"
                    className="photo-frame w-20 h-20 lg:w-28 lg:h-28 rounded-full object-cover mx-auto shadow-sm border-2 border-gray-300"
                    data-testid="birthday-photo"
                  />
                </div>

                <h1 className="font-sans text-xl lg:text-2xl font-semibold text-white mb-1">
                  {BIRTHDAY_MESSAGES.mainTitle}
                </h1>
                <h2 className="text-lg lg:text-xl text-gray-300 mb-5 font-medium">
                  {BIRTHDAY_MESSAGES.name}
                </h2>
                
                {/* Simple Age Display */}
                <div className="mb-6" data-testid="age-calculator">
                  <p className="text-sm text-gray-300 mb-3">{BIRTHDAY_MESSAGES.ageCalculatorTitle}</p>
                  <div className="inline-flex items-center gap-6 text-center bg-transparent p-3">
                    <div>
                      <div className="text-base font-normal text-white" data-testid="days-counter">
                        {ageStats.days.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400">days</div>
                    </div>
                    <div>
                      <div className="text-base font-normal text-white" data-testid="hours-counter">
                        {ageStats.hours.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400">hours</div>
                    </div>
                    <div>
                      <div className="text-base font-normal text-white" data-testid="minutes-counter">
                        {ageStats.minutes.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400">minutes</div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed mb-3 max-w-md mx-auto">
                  {BIRTHDAY_MESSAGES.mainMessage}
                </p>



              </div>
            </motion.div>
          </div>
        </section>


      </div>
    </div>
  )
}

export default BirthdayCard
