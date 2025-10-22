export const capitalize=(string)=>
{
    return string[0].toUpperCase()+string.slice(1)
}

export const reverseString=(string)=>{
    return string.split('').reverse().join('')
}

export const calculator={
    add : function (a,b){
        return a+b
    },
    sub: function(a,b){
        return a-b
    },
    mul: function(a,b){
        return a*b
    },
    div: function(a,b)
    {
        return a/b
    }
}

export const caesarCipher=(string,key)=>{
    let cipher=[]
    string.split('').map(char => {
        let charCode=char.charCodeAt(char[0])+key
        if(charCode>122)
        {
            let diff=charCode-122
            charCode=97+diff-1
        }
        cipher.push(String.fromCharCode(charCode))
    });
    return cipher.join('')
}