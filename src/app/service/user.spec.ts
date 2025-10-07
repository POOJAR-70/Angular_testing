import { TestBed } from '@angular/core/testing';

import { User ,UserData} from './user';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('User', () => {
  let service: User;
  let http:HttpTestingController;

  
  const mockUsers: UserData[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
  ];


  beforeEach(() => {
    TestBed.configureTestingModule({
      imports:[HttpClientTestingModule],
      providers:[User]
    });
    service = TestBed.inject(User);
    http=TestBed.inject(HttpTestingController);
  });

  afterEach(()=>{
    http.verify();
  })

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch the user',()=>{
    service.getUser().subscribe((users:any)=>{
      // expect(users).toEqual(mockUsers);
      expect(users).toBeTruthy();

    })
    const req = http.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers)//passing the data
  })
});
