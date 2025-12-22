import formatCurrency from "../../scripts/utils/money.js";

describe('test suite : format currency',()=>{
    it('convert cents into dollars',()=>{
        expect(formatCurrency(2098)).toEqual('20.98');
    });

    it('works with 0',()=>{
        expect(formatCurrency(0)).toEqual('0.00');
    });

    it('round up to nearest cent ',()=>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
    })
});
