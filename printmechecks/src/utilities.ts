export interface CheckData {
    accountHolderName: string
    accountHolderAddress: string
    accountHolderCity: string
    accountHolderState: string
    accountHolderZip: string
    checkNumber: string
    date: string
    bankName: string
    amount: string
    payTo: string
    memo: string
    signature: string
    routingNumber: string
    bankAccountNumber: string
    lineLength?: number
}

function formatMoney (number: string) {
    const numberFloat: number = parseFloat(number)
    return numberFloat.toLocaleString('en-US', {style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2})
}

export { formatMoney }

