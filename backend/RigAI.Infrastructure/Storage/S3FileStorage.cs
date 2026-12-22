using Amazon.S3;
using Amazon.S3.Model;
using Microsoft.Extensions.Options;
using RigAI.Application.Interfaces;

namespace RigAI.Infrastructure.Storage;

public class S3FileStorage(IAmazonS3 s3Client, IOptions<S3Options> options) : IFileStorage
{
    private readonly string _bucketName = options.Value.BucketName;

    public async Task UploadAsync(Stream fileStream, string key, string contentType, CancellationToken cancellationToken = default)
    {
        var request = new PutObjectRequest
        {
            BucketName = _bucketName,
            Key = key,
            InputStream = fileStream,
            ContentType = contentType
        };

        await s3Client.PutObjectAsync(request, cancellationToken);
    }

    public async Task DeleteAsync(string key, CancellationToken cancellationToken = default)
    {
        var request = new DeleteObjectRequest
        {
            BucketName = _bucketName,
            Key = key
        };

        await s3Client.DeleteObjectAsync(request, cancellationToken);
    }

    public async Task<string> GetPresignedUrlAsync(string key, CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        
        var request = new GetPreSignedUrlRequest
        {
            BucketName = _bucketName,
            Key = key,
            Verb = HttpVerb.GET,
            Expires = DateTime.UtcNow.AddMinutes(10)
        };

        return await s3Client.GetPreSignedURLAsync(request);
    }
}