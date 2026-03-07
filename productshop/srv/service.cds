@protocol: 'rest'
service product {
    function printhelloworld (input: String) returns String;

    function talkToSam (input: String) returns String;

    function addNums (num1: Integer, num2: Integer) returns Integer;

    @open
    type object {};

    function myCarInfo(option: Integer) returns object;
}