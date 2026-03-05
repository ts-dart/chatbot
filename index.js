const handleDays = (numDay) => {  
  switch (numDay) {
    case 0: return 'domingo'
    case 1: return 'segunda-feira'
    case 2: return 'terça-feira'
    case 3: return 'quarta-feira'
    case 4: return 'quinta-feira'
    case 5: return 'sexta-feira'
    case 6: return 'sabado'
    default: return 'Dia Inválido'
  }
}

const dateHandle = (inputDate = null) => {
  const date = inputDate ? new Date(inputDate) : new Date()
  
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  
  return {
    hours: date.getHours(),
    dayString: handleDays(date.getDay()),
    year: date.getFullYear(),
    dateString: `${date.getFullYear()}-${month}-${day}`
  }
}

const searchHolidays = async (year) => {
  try {
    const response = await fetch(`https://brasilapi.com.br/api/feriados/v1/${year}`)
    return await response.json()
  } catch (error) {
    console.error('Erro ao buscar feriados da API:', error)
    return []
  }
}

const main = async (testDate = null) => {
  const currentDate = dateHandle(testDate)
  
  // Verificação de Finais de Semana
  if (currentDate.dayString === 'domingo' || currentDate.dayString === 'sabado') {
    console.log('Fora do horário de funcionamento (Final de semana)')
    return
  }

  // Verificação de Feriados
  const holidays = await searchHolidays(currentDate.year)
  const isHoliday = holidays.find(data => data.date === currentDate.dateString)
  
  if (isHoliday) {
    console.log(`Fora do horário de funcionamento por ser feriado (${isHoliday.name})`)
    return
  }

  // Verificação de Horário Comercial
  const { hours, dayString } = currentDate
  
  // Lógica para Sexta-feira (08:00 às 19:00) 
  if (dayString === 'sexta-feira') {
    if (hours >= 8 && hours < 19) {
      console.log('Dentro do horário de funcionamento')
    } else {
      console.log('Fora do horário de funcionamento')
    }
    return
  }

  // Lógica para Segunda a Quinta-feira (08:00 às 20:00) 
  if (hours >= 8 && hours < 20) {
    console.log('Dentro do horário de funcionamento')
  } else {
    console.log('Fora do horário de funcionamento')
  }
}

// === TESTES ===

// Executa para o momento atual
console.log('--- Teste Momento Atual ---')
main()

// Executa os cenários do PDF
/*
setTimeout(() => {
    console.log('\n--- Cenários de Teste ---')
    main('2025-12-30T10:15:00') 
    main('2025-12-30T19:10:00') 
    main('2025-12-28T11:00:00') 
    main('2025-12-25T10:00:00')
}, 1000)
*/