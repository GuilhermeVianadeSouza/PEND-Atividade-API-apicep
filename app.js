'use strict'

async function pesquisarCep(cep){
    const url = `https://corsproxy.io/?url=https://cdn.apicep.com/file/apicep/${cep}.json`
    const response = await fetch (url)
    const data = await response.json()
    return data
}

async function preencherCampos ({target}) {
    
    const apiCep = await pesquisarCep(target.value)
    document.getElementById('endereco').value = apiCep.address
    document.getElementById('bairro').value = apiCep.district
    document.getElementById('cidade').value = apiCep.city
    document.getElementById('estado').value = apiCep.state
}

document.getElementById('cep').addEventListener('focusout', preencherCampos)