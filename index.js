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