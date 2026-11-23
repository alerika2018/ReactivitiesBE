using System;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Persistence;

namespace Application.Activities.Queries;
public class GetActivityList
{
    public class Query : IRequest<List<Activity>> { }
  
    public class Handler(AppDbContext context, ILogger<GetActivityList> logger) : IRequestHandler<Query, List<Activity>>
    {
        public async Task<List<Activity>> Handle(Query request, CancellationToken cancellationToken)
        {
            try
            {
                for (int i = 0; i < 10; i++)
                {
                    cancellationToken.ThrowIfCancellationRequested();
                    await Task.Delay(1000, cancellationToken);
                    logger.LogInformation($"Task {i} has been completed");
                }
                cancellationToken.ThrowIfCancellationRequested();
                await Task.Delay(3000, cancellationToken);
                logger.LogInformation("Task has been completed");

            }
            catch (Exception)
            {
                logger.LogInformation("Task has been cancelled");
            }
            return await context.Activities.ToListAsync(cancellationToken);
        }
    }
        
    
}
