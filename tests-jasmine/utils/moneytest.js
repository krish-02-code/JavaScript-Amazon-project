import formatCurrency from "../../scripts/utils/money.js";

describe('test suite : format currency',()=>{
    it('test for negative number',()=>{
      expect(formatCurrency(-1023)).toEqual('-10.23');
    })

    it('convert flaoting number to nearest',()=>{
        expect(formatCurrency(2000.4)).toEqual('20.00');
    })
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
